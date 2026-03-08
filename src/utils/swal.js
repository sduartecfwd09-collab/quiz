import Swal from 'sweetalert2';

// Create a mixin with consistent classes and sizing so every call looks the same
const configured = Swal.mixin({
  customClass: {
    popup: 'swal-custom-popup',
    title: 'swal-custom-title',
    htmlContainer: 'swal-custom-content',
    content: 'swal-custom-content',
    confirmButton: 'swal-custom-button',
    cancelButton: 'swal-custom-button'
  },
  buttonsStyling: false
});

export default configured;
