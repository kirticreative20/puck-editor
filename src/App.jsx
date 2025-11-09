import { Editor } from './Editor'
import { Page } from './Page'
import { exportToHtml, downloadAsHtml } from './utils/exportHtml'
import './App.css'

function App() {
  // Make functions available globally for console access
  if (typeof window !== "undefined") {
    window.exportPuckToHtml = exportToHtml;
    window.downloadPuckAsHtml = downloadAsHtml;
  }

  // Check if we're in preview mode
  const urlParams = new URLSearchParams(wiDesktopndow.location.search);
  const isPreview = urlParams.get('preview') === 'true';

  // Render preview page or editor
  if (isPreview) {
    return <Page />;
  }

  return (
    <>
      <Editor />
    </>
  )
}

export default App;
