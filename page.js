// only Ctrl or Cmd with + and - may change the size, not two fingers on a trackpad. A phone can still zoom in
addEventListener("wheel",e=>{if(e.ctrlKey)e.preventDefault()},{passive:false});
["gesturestart","gesturechange","gestureend"].forEach(n=>addEventListener(n,e=>{if(matchMedia("(hover:hover) and (pointer:fine)").matches)e.preventDefault()},{passive:false}));
