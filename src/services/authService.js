import {
    useMutation
} from '@tanstack/react-query';
import axios from 'axios';
import { useConfig } from '../ConfigContext';
import { useCallback } from 'react';

export const useLogin = () => {
  const config = useConfig();

  const loginFn = useCallback(async (credentials) => {
    const apiClient = axios.create({
      baseURL: `${config.apiBaseUrl}${config.apiEndpoint}`,
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const response = await apiClient.post('/auth/login', credentials);
    return response.data;
  }, [config]);

  return useMutation({
    mutationFn: loginFn,
  });
};

export const useLogout = () => {
  const config = useConfig();

  const logoutFn = useCallback(async () => {
    const apiClient = axios.create({
      baseURL: `${config.apiBaseUrl}${config.apiEndpoint}`,
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const response = await apiClient.post('/auth/logout');
    return response.data;
  }, [config]);

  return useMutation({
    mutationFn: logoutFn,
  });
};