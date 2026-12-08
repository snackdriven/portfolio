(function () {
  'use strict';
  const status = document.getElementById('midi-status');
  const stop = document.getElementById('midi-stop');
  const volume = document.getElementById('midi-volume');
  const tracks = [...document.querySelectorAll('#midi-playlist button')];
  let synth;
  let request;
  let generation = 0;
  let active;

  function clearSelection() {
    tracks.forEach(button => button.removeAttribute('aria-current'));
    active = null;
  }
  function halt() {
    generation++;
    if (request) request.abort();
    if (synth) synth.stopMIDI();
    clearSelection();
    stop.disabled = true;
  }
  stop.addEventListener('click', function () { halt(); status.textContent = 'Music stopped.'; });
  volume.addEventListener('input', function () { if (synth) synth.setMasterVol(Number(volume.value) / 100); });
  tracks.forEach(button => {
    const url = '/assets/amandas-midi/' + button.value;
    const download = document.createElement('a');
    download.href = url;
    download.download = button.value;
    download.className = 'midi-download';
    download.textContent = '.mid';
    download.setAttribute('aria-label', 'Download ' + button.textContent + ' MIDI');
    button.parentElement.append(download);
    button.addEventListener('click', async function () {
      halt();
      const current = generation;
      const controller = new AbortController();
      request = controller;
      status.textContent = 'Loading ' + button.textContent + '…';
      stop.disabled = false;
      try {
        if (!synth) synth = new WebAudioTinySynth({ quality: 1, useReverb: 0, voices: 64 });
        synth.setMasterVol(Number(volume.value) / 100);
        await synth.getAudioContext().resume();
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error('MIDI request failed');
        const data = await response.arrayBuffer();
        if (current !== generation) return;
        synth.loadMIDI(data);
        synth.playMIDI();
        active = button;
        button.setAttribute('aria-current', 'true');
        status.textContent = 'Playing: ' + button.textContent;
      } catch (error) {
        if (current !== generation || error.name === 'AbortError') return;
        halt();
        status.textContent = 'Could not play this song. Try its MIDI download or Amanda’s original menu.';
      }
    });
  });
  window.setInterval(function () {
    if (active && synth && !synth.getPlayStatus().play) {
      const title = active.textContent;
      halt();
      status.textContent = 'Finished: ' + title + '. Pick another song.';
    }
  }, 500);
  window.addEventListener('pagehide', halt);
})();
