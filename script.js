
function printCV() {
  const iframe = document.createElement('iframe');
  iframe.style.display = 'none';
  iframe.src = 'CV.pdf';
  document.body.appendChild(iframe);
  iframe.onload = function () {
    iframe.contentWindow.focus();
    iframe.contentWindow.print();
  };
}
