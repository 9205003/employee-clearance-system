// Simple client-side redirect based on the selected role.
// This lets you navigate between static pages without a backend.
(function() {
  const form = document.getElementById('loginForm');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault(); // prevent actual form submission for this static demo

    // The role <select> already exists in your HTML: <select id="role">...</select>
    const roleSelect = document.getElementById('role');
    const role = roleSelect ? roleSelect.value : '';

    // Redirect rules for this static prototype:
    // - employee      -> employee_self_declaration.html
    // - department    -> dpt_approver.html
    // - approver/hr/admin -> dpt_approver.html (placeholder pages can be added later)
    if (role === 'employee') {
      window.location.href = 'employee_self_declaration.html';
    } else if (role === 'department' || role === 'approver' || role === 'hr' || role === 'admin') {
      window.location.href = 'dpt_approver.html';
    } else {
      // Default fallback
      window.location.href = 'dpt_approver.html';
    }
  });
})();
