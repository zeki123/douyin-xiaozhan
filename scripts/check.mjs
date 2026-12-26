import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

export function inspect(dir) {
  const root=fs.realpathSync(dir), errors=[], warnings=[];
  function regular(name) {
    const file=path.resolve(root,name);
    const inside=p=>!path.relative(root,p).startsWith('..')&&!path.isAbsolute(path.relative(root,p));
    return inside(file)&&fs.existsSync(file)&&inside(fs.realpathSync(file))&&fs.statSync(file).isFile();
  }
  if (!regular('openplay.json')) errors.push('缺项目根目录内的 openplay.json');
  else {
    try {
      const cfg=JSON.parse(fs.readFileSync(path.join(root,'openplay.json'),'utf8').replace(/^\uFEFF/,''));
      if (!cfg.detailEntry) warnings.push('未声明 detailEntry，核对是否采用单入口模板');
      else if (typeof cfg.detailEntry!=='string'||path.isAbsolute(cfg.detailEntry)||!regular(cfg.detailEntry)) errors.push('detailEntry 未指向项目内有效文件');
    } catch { errors.push('无法读取或解析 openplay.json'); }
  }
  if(!regular('index.html')) warnings.push('未发现 index.html，请核对当前模板');
  function scan(folder) {
    for (const entry of fs.readdirSync(folder,{withFileTypes:true})) {
      const n=entry.name,p=path.join(folder,n);
      if(entry.isSymbolicLink()){warnings.push('跳过链接 '+path.relative(root,p));continue;}
      if(['node_modules','.git'].includes(n))continue;
      if(/^(\.env($|\.)|\.dy$|\.douyin-interact-bridge-cli$|id_rsa$)|\.(pem|key|log)$/i.test(n)){
        warnings.push('核对产物是否排除 '+path.relative(root,p));continue;
      }
      if(entry.isDirectory())scan(p);
    }
  }
  scan(root);
  return {errors,warnings};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try {
    const result=inspect(process.argv[2]||'.');
    console.log(JSON.stringify(result,null,2));
    console.log('仅做本地结构检查，未扫描密钥内容，未执行官方校验。');
    process.exitCode=result.errors.length?1:0;
  } catch(e){console.error(e.message);process.exitCode=2;}
}
