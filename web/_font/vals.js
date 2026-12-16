const fs=require('fs');const s=fs.readFileSync(process.argv[2],'utf8');
const a=s.indexOf('class Component');const b=s.indexOf('</script>',a);
class DCLogic{constructor(p){this.props=p||{};this.state={};}setState(){}}
const C=eval('('+s.slice(a,b).replace(/^class Component/,'class Component')+')');
const c=new C({});const v=c.renderVals();
const out={};for(const k in v){if(typeof v[k]!=='function')out[k]=v[k];}
console.log(JSON.stringify(out));
