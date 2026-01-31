export type Settings = {
  name: string;
  code: string;
};

let _settings: Settings = { name: '', code: '' };

export function saveSettings(s: Settings) {
  _settings = { ...s };
}

export function getSettings(): Settings {
  return _settings;
}
