(()=>{
 const ignored='.reveal-accessible,.reveal-front,script,style,video,img,iframe,[hidden]';
 function plain(node){if(node.nodeType===3)return node.textContent;if(node.nodeType!==1&&node.nodeType!==11)return '';if(node.nodeType===1&&node.matches(ignored))return '';if(node.nodeName==='BR')return '\n';const text=Array.from(node.childNodes,plain).join('');return /^(P|DIV|SECTION|ARTICLE|H[1-6]|LI|TR|FIGCAPTION)$/.test(node.nodeName)?text+'\n':text;}
 document.addEventListener('copy',e=>{if(e.target.closest?.('input,textarea,[contenteditable="true"]'))return;const selection=getSelection();if(!selection||selection.isCollapsed||!e.clipboardData)return;let text='';for(let i=0;i<selection.rangeCount;i++)text+=plain(selection.getRangeAt(i).cloneContents());if(!text)return;e.clipboardData.setData('text/plain',text.replace(/\n{3,}/g,'\n\n').trim());e.preventDefault();});
 function isMedia(target){return target instanceof Element && !target.closest('a[download]') && (target.closest('img,video')||target.closest('a')?.querySelector('img,video'));}
 document.addEventListener('contextmenu',e=>{if(isMedia(e.target))e.preventDefault();});
 document.addEventListener('dragstart',e=>{if(isMedia(e.target))e.preventDefault();});
 function protect(root){if(!(root instanceof Element)&&root!==document)return;const nodes=[...(root.matches?.('img,video')?[root]:[]),...root.querySelectorAll('img,video')];for(const node of nodes){node.draggable=false;if(node.tagName==='VIDEO')node.setAttribute('controlslist','nodownload');}}
 protect(document);new MutationObserver(records=>{for(const r of records)for(const node of r.addedNodes)protect(node);}).observe(document.body,{childList:true,subtree:true});
})();