document.getElementById("copy-site").addEventListener("click",async()=>{
 const status=document.getElementById("copy-status");
 try { await navigator.clipboard.writeText(location.origin+location.pathname); status.textContent="Link copied."; }
 catch { status.textContent="Copy the address from your browser to share this portfolio."; }
});
