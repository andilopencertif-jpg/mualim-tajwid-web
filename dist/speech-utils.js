(function (root) {
  function tokenKey(token) {
    return String(token || '')
      .normalize('NFD')
      .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
      .replace(/[ٱإأآ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/[^\u0621-\u064A]/g, '');
  }

  function sameSequence(words, leftStart, rightStart, length) {
    for (let i = 0; i < length; i++) {
      if (tokenKey(words[leftStart + i]) !== tokenKey(words[rightStart + i])) return false;
    }
    return true;
  }

  function compact(text) {
    const input = String(text || '').trim().split(/\s+/).filter(Boolean);
    const output = [];
    for (const word of input) {
      if (!tokenKey(word) || tokenKey(word) === tokenKey(output.at(-1))) continue;
      output.push(word);
      let changed = true;
      while (changed) {
        changed = false;
        const maximum = Math.min(8, Math.floor(output.length / 2));
        for (let length = maximum; length >= 1; length--) {
          const rightStart = output.length - length;
          const leftStart = rightStart - length;
          if (sameSequence(output, leftStart, rightStart, length)) {
            output.splice(rightStart, length);
            changed = true;
            break;
          }
        }
      }
    }
    return output.join(' ');
  }

  function merge(base, addition) {
    const left = compact(base).split(/\s+/).filter(Boolean);
    const right = compact(addition).split(/\s+/).filter(Boolean);
    if (!left.length) return right.join(' ');
    if (!right.length) return left.join(' ');
    let overlap = 0;
    const maximum = Math.min(12, left.length, right.length);
    for (let length = maximum; length >= 1; length--) {
      if (sameSequence([...left, ...right], left.length - length, left.length, length)) {
        overlap = length;
        break;
      }
    }
    return compact([...left, ...right.slice(overlap)].join(' '));
  }

  const api = { compact, merge };
  root.MualimSpeech = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
