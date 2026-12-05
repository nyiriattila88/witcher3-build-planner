import { useState, type JSX } from 'react';
import { NAME_LENGTH, normalizeBuildName, type Build } from '../build/build';

type BuildNameFieldProps = {
  readonly name: string;
  readonly onChange: (change: (draft: Build) => void) => void;
};

// The build's name. While it has the focus the field keeps what is typed, a space at the end included,
// while the build keeps the name in its one spelling. It shows that spelling once the focus leaves, and
// follows the build when a load or a reset changes the name.
export function BuildNameField({ name, onChange }: BuildNameFieldProps): JSX.Element {
  const [text, setText] = useState(name);
  const [shown, setShown] = useState(name);
  if (name !== shown) {
    setShown(name);
    if (normalizeBuildName(text) !== name) setText(name);
  }
  return (
    <label className="build-name">
      <span className="build-name-label">Build name</span>
      <input
        type="text"
        value={text}
        placeholder="Name your build"
        spellCheck={false}
        onBlur={() => {
          setText(name);
        }}
        onChange={(event) => {
          const typed = Array.from(event.target.value).slice(0, NAME_LENGTH).join('');
          setText(typed);
          onChange((draft) => {
            draft.rename(typed);
          });
        }}
      />
    </label>
  );
}
