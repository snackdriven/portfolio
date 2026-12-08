/** @jest-environment jsdom */

describe('Amanda’s MIDI jukebox', () => {
  let synth;
  const flush = async () => { for (let i = 0; i < 8; i++) await Promise.resolve(); };
  const response = () => ({ ok: true, arrayBuffer: async () => new ArrayBuffer(8) });
  const click = value => document.querySelector(`button[value="${value}"]`).click();
  beforeEach(() => {
    jest.useFakeTimers();
    document.body.innerHTML = '<p id="midi-status">Pick a song.</p><button id="midi-stop" disabled>Stop</button><input id="midi-volume" value="35"><ol id="midi-playlist"><li><button value="one.mid">One</button></li><li><button value="two.mid">Two</button></li></ol>';
    synth = { stopMIDI: jest.fn(), setMasterVol: jest.fn(), getAudioContext: () => ({ resume: async () => {} }), loadMIDI: jest.fn(), playMIDI: jest.fn(), getPlayStatus: () => ({ play: true }) };
    window.WebAudioTinySynth = jest.fn(() => synth);
    global.fetch = jest.fn(async () => response());
    jest.isolateModules(() => require('../assets/amandas-midi.js'));
  });
  afterEach(() => {
    window.dispatchEvent(new Event('pagehide'));
    jest.clearAllTimers();
    jest.useRealTimers();
    delete global.fetch;
    delete window.WebAudioTinySynth;
  });
  it('waits for a song choice before creating audio or fetching music', () => {
    expect(window.WebAudioTinySynth).not.toHaveBeenCalled();
    expect(fetch).not.toHaveBeenCalled();
    expect(document.querySelectorAll('a[download]')).toHaveLength(2);
  });
  it('does not start a pending song after Stop', async () => {
    let resolve;
    fetch.mockImplementation(() => new Promise(done => { resolve = done; }));
    click('one.mid'); await flush();
    const signal = fetch.mock.calls[0][1].signal;
    document.getElementById('midi-stop').click();
    resolve(response()); await flush();
    expect(signal.aborted).toBe(true);
    expect(synth.playMIDI).not.toHaveBeenCalled();
    expect(document.getElementById('midi-status').textContent).toBe('Music stopped.');
  });
  it('keeps the newest song when an older request finishes late', async () => {
    let first;
    fetch.mockImplementationOnce(() => new Promise(done => { first = done; }));
    click('one.mid'); await flush();
    click('two.mid'); await flush();
    first(response()); await flush();
    expect(synth.playMIDI).toHaveBeenCalledTimes(1);
    expect(document.getElementById('midi-status').textContent).toBe('Playing: Two');
    expect(document.querySelector('[aria-current="true"]').value).toBe('two.mid');
  });
  it('reports a failed download and allows another selection', async () => {
    fetch.mockResolvedValueOnce({ ok: false });
    click('one.mid'); await flush();
    expect(synth.playMIDI).not.toHaveBeenCalled();
    expect(document.getElementById('midi-status').textContent).toContain('Could not play');
    click('two.mid'); await flush();
    expect(synth.playMIDI).toHaveBeenCalledTimes(1);
  });
  it('stops audio when leaving the jukebox', async () => {
    click('one.mid'); await flush();
    window.dispatchEvent(new Event('pagehide'));
    expect(synth.stopMIDI).toHaveBeenCalled();
    expect(document.getElementById('midi-stop').disabled).toBe(true);
  });
});
