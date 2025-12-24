// src/config.js
import localConfig from '../env/local/appConfig.json';
import sitConfig from '../env/sit/appConfig.json';

const configs = {
  local: localConfig,
  sit: sitConfig,
  // Add more environments as needed
};

const loadAppConfig = () => {
  const env = import.meta.env.MODE || 'local';
  return Promise.resolve(configs[env] || localConfig);
};

export default loadAppConfig;