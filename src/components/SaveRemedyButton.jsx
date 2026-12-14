import { useEffect, useState } from 'react';
import { isRemedySaved, removeSavedRemedy, saveRemedy } from '../data/shelfStorage.js';

export default function SaveRemedyButton({ remedy }) {
  const [saved, setSaved] = useState(() => isRemedySaved(remedy.id));
  const [error, setError] = useState('');

  useEffect(() => {
    const update = () => setSaved(isRemedySaved(remedy.id));
    update();
    setError('');
    window.addEventListener('storage', update);
    window.addEventListener('remedy-shelf-change', update);
    return () => {
      window.removeEventListener('storage', update);
      window.removeEventListener('remedy-shelf-change', update);
    };
  }, [remedy.id]);

  function handleSave() {
    const updated = saved ? removeSavedRemedy(remedy.id) : saveRemedy(remedy.id);
    if (updated) {
      setSaved(!saved);
      setError('');
    } else {
      setError(saved ? 'Unable to remove this remedy from your browser.' :
        'Unable to save on this browser. Check your storage settings.');
    }
  }

  return (
    <>
      <button className="button button-secondary" type="button" onClick={handleSave}>
        {saved ? 'Remove from Shelf' : 'Save remedy'}
      </button>
      {error && <p className="rr-feedback" role="alert">{error}</p>}
    </>
  );
}
