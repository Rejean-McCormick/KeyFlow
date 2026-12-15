import {compile,translate,validate} from './engine.mjs';
const $=id=>document.getElementById(id);
const el=(tag,text,cls)=>{const node=document.createElement(tag);if(text!==undefined)node.textContent=text;if(cls)node.className=cls;return node};
const get=async path=>{const r=await fetch(path);if(!r.ok)throw Error('Ressource indisponible');return r.json()};
const registry=await get('./registry.json'), sample=await get('./sample.json');
let blueprint=structuredClone(sample), model, language='fr', answers=Object.create(null);
const multi=new Set(['multi_select','checkbox_group']), boolean=new Set(['boolean','checkbox','consent']), numeric=new Set(['number','integer']);
const label=key=>translate(model,key,language);
function translated(target,key){const t=label(key);target.textContent=t.text;if(t.status==='fallback')target.style.fontStyle='italic';else target.style.fontStyle='';if(t.status==='missing')target.title='Traduction manquante';else target.title='';}
function showErrors(items){$('errors').replaceChildren(...items.map(x=>el('p',x.path+' — '+x.message)));$('errors').hidden=!items.length;}
function install(next,reset=true){
  const c=compile(next,registry);
  if(!c.ok){showErrors(c.errors);return false}
  blueprint=structuredClone(next);model=c.model;
  if(reset)answers=Object.create(null);
  if(![model.languages.source,...model.languages.targets].includes(language))language=model.languages.source;
  $('raw').value=JSON.stringify(blueprint,null,2);
  showErrors(c.warnings);
  render();return true;
}
function button(text,fn,cls){const b=el('button',text,cls);b.type='button';b.onclick=fn;return b}
function download(data,name){const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)+'\n'],{type:'application/json'}));const a=el('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function render(){
  const locales=[...new Set([model.languages.source,...model.languages.targets])];
  $('language').replaceChildren(...locales.map(l=>{const o=el('option',l);o.value=l;return o}));$('language').value=language;
  $('formId').textContent=model.form.id+' · brouillon';
  translated($('formTitle'),model.form.title_key);translated($('formDescription'),model.form.description_key);
  $('blocks').replaceChildren();
  model.blocks.forEach((b,i)=>{
    const row=el('div',undefined,'block-row');const title=el('span');translated(title,b.title_key);
    const remove=button('Retirer',()=>{const next=structuredClone(blueprint);next.blocks.splice(i,1);if(install(next,false)){for(const f of b.fields)delete answers[f.id];render()}});
    remove.disabled=model.blocks.length===1;row.append(title,remove);$('blocks').append(row)
  });
  const available=registry.blocks.filter(b=>!model.blocks.some(x=>x.id===b.block_id));
  $('addBlock').replaceChildren(...available.map(b=>{const o=el('option');o.value=b.block_id;translated(o,b.title_key);return o}));$('add').disabled=!available.length;
  const form=$('preview');form.replaceChildren();$('result').hidden=true;
  for(const b of model.blocks){const group=el('fieldset');const legend=el('legend');translated(legend,b.title_key);const fields=el('div',undefined,'fields');group.append(legend,fields);for(const f of b.fields)fields.append(renderField(f));form.append(group)}
  const actions=el('div',undefined,'actions');
  actions.append(button('Réinitialiser',()=>{answers=Object.create(null);render()}));
  const submit=el('button','Vérifier la saisie','primary');submit.type='submit';actions.append(submit);form.append(actions);
  form.onsubmit=e=>{e.preventDefault();const r=validate(model,answers);for(const n of form.querySelectorAll('.err'))n.textContent='';$('result').hidden=false;$('result').replaceChildren();
    if(!r.ok){for(const issue of r.errors){const n=document.getElementById('error-'+issue.path);if(n)n.textContent=issue.message;}$('result').append(el('p','Corrigez les valeurs signalées.'));return}
    $('result').append(el('p','Saisie valide pour cet aperçu. Rien n’a été soumis.'),button('Exporter la saisie de test',()=>download({form_id:model.form.id,locale:language,values:r.values,status:'local_test'},model.form.id+'-test.json')));
  };
}
function renderField(f){
  const wrap=el('div',undefined,'field'+(f.type==='textarea'?' wide':''));const title=el('label');translated(title,f.label_key);if(f.required)title.append(' *');
  const err=el('span',undefined,'err');err.id='error-'+f.id;err.setAttribute('role','alert');title.htmlFor='f-'+f.id;
  if(f.type==='display'){wrap.append(title);return wrap}
  if(f.type==='hidden'){wrap.hidden=true;return wrap}
  // Literal defaults are initialized once, not reinserted after user clears.
  if(!Object.hasOwn(answers,f.id)&&Object.hasOwn(f,'default_value'))answers[f.id]=structuredClone(f.default_value);
  const current=answers[f.id];let control;
  const update=v=>{answers[f.id]=v;$('result').hidden=true;err.textContent=''};
  if(f.type==='radio'||multi.has(f.type)||boolean.has(f.type)){
    control=el('div',undefined,'choices');control.setAttribute('role','group');title.id='label-'+f.id;control.setAttribute('aria-labelledby',title.id);
    const opts=boolean.has(f.type)?[{key:'true'}]:f.options;
    for(const [i,o] of opts.entries()){const l=el('label'),input=el('input');input.type=f.type==='radio'?'radio':'checkbox';input.name=f.id;input.id='f-'+f.id+'-'+i;input.value=o.key;input.checked=boolean.has(f.type)?current===true:multi.has(f.type)?Array.isArray(current)&&current.includes(o.key):current===o.key;
      const span=el('span',boolean.has(f.type)?(language==='fr'?'Oui':'Yes'):undefined);if(!boolean.has(f.type))translated(span,o.label_key||o.key);
      input.onchange=()=>update(boolean.has(f.type)?input.checked:multi.has(f.type)?[...control.querySelectorAll('input:checked')].map(x=>x.value):input.value);
      l.append(input,span);control.append(l);
    }
    // Required boolean fields are separate from explicit consent.
    if(boolean.has(f.type)&&f.type!=='consent'&&!Object.hasOwn(answers,f.id))answers[f.id]=false;
  }else if(f.type==='select'){
    control=el('select');const placeholder=el('option','—');placeholder.value='';control.append(placeholder);for(const o of f.options){const option=el('option');option.value=o.key;translated(option,o.label_key||o.key);control.append(option)}control.value=current??'';control.onchange=()=>update(control.value);
  }else {control=el(f.type==='textarea'?'textarea':'input');if(f.type!=='textarea')control.type=numeric.has(f.type)?'number':f.type==='datetime'?'datetime-local':f.type==='phone'?'tel':['email','date'].includes(f.type)?f.type:'text';if(numeric.has(f.type))control.step=f.type==='integer'?'1':'any';control.value=current??'';control.oninput=()=>update(numeric.has(f.type)?(control.value===''?'':control.valueAsNumber):control.value)}
  control.id='f-'+f.id;control.setAttribute('aria-describedby',err.id);wrap.append(title,control);if(f.help_key){const h=el('small');translated(h,f.help_key);wrap.append(h)}wrap.append(err);return wrap;
}
$('language').onchange=e=>{language=e.target.value;render()};
$('add').onclick=()=>{const next=structuredClone(blueprint);next.blocks.push({id:$('addBlock').value,reuse_existing:true});install(next,false)};
$('sample').onclick=()=>install(sample);
$('apply').onclick=()=>{try{install(JSON.parse($('raw').value))}catch(e){showErrors([{path:'JSON',message:e.message}])}};
$('import').onchange=async e=>{try{const file=e.target.files[0];if(!file)return;if(file.size>1_048_576)throw Error('Taille maximale : 1 Mio');install(JSON.parse(await file.text()))}catch(e){showErrors([{path:'Import',message:e.message}])}finally{e.target.value=''}};
$('downloadBlueprint').onclick=()=>download(blueprint,model.form.id+'.json');
install(sample);
