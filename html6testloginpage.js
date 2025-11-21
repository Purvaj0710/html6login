alert("Session expired, please login again!.");
 
document.body.innerHTML = `
<style>
  body { font-family: Arial; background:#f2f2f2; padding:40px; }
  .box { max-width:400px; margin:auto; padding:20px; background:white;
         border-radius:10px; box-shadow:0 0 10px rgba(0,0,0,0.2); }
  h2 { text-align:center; }
  input { width:100%; padding:10px; margin:10px 0; border:1px solid #ccc;
          border-radius:5px; }
  button { width:100%; padding:10px; background:#007bff; color:white;
           border:none; border-radius:5px; cursor:pointer; }
</style>
 
<div class="box">
<h2>Session Expired</h2>
<p>This is a harmless demo.</p>
 
  <input type="text" placeholder="Username (demo only)">
<input type="password" placeholder="Password (demo only)">
 
  <button id="demoBtn">Login</button>
</div>
`;
 
// Attach the function safely after DOM update
document.getElementById("demoBtn").addEventListener("click", function () {
    alert("Demo only — no credentials collected.\nSafe demonstration of button behavior.");
});