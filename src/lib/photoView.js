// open the big photo (PhotoView.jsx) from anywhere
export function openPhotoView() {
  window.dispatchEvent(new Event('open-photo-view'))
}
