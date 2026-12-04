import { useEffect } from 'react';

// Updates document.title whenever the active route mounts or its title changes.
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
