// profiles.js - simple interactions for profile pages
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.hire-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openContactModal();
    });
  });
  document.querySelectorAll('.back-marketplace').forEach(link => {
    link.addEventListener('click', (e) => {
      // allow normal navigation; no-op to preserve behavior
    });
  });

  function openContactModal(){
    // create modal only once
    if(document.getElementById('contactModalOverlay')) return createAndShow();
    createAndShow();

    function createAndShow(){
      const overlay = document.createElement('div'); overlay.id = 'contactModalOverlay'; overlay.className='contact-modal-overlay';
      const modal = document.createElement('div'); modal.className='contact-modal';
      modal.innerHTML = `
        <h3>Contact Freelancer</h3>
        <form id="contactForm">
          <label>Name</label>
          <input name="name" required />
          <label>Email</label>
          <input name="email" type="email" required />
          <label>Project Details</label>
          <textarea name="details" rows="4" required></textarea>
          <label>Budget (USD)</label>
          <input name="budget" />
          <div class="modal-actions">
            <button class="btn-outline" id="contactCancel">Cancel</button>
            <button class="btn-primary" type="submit">Send Request</button>
          </div>
        </form>
      `;
      overlay.appendChild(modal); document.body.appendChild(overlay);
      // show
      overlay.addEventListener('click', (e)=>{ if(e.target===overlay) overlay.remove(); });
      document.getElementById('contactCancel').addEventListener('click', (ev)=>{ ev.preventDefault(); overlay.remove(); });
      const form = document.getElementById('contactForm');
      form.addEventListener('submit', function(ev){ ev.preventDefault(); overlay.remove(); alert('Request sent — check your inbox or backend.'); });
    }
  }
});
