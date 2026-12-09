import axios from 'axios';

export const isAbortError = (error) =>
  axios.isCancel(error) || (error instanceof Error && error.name === 'AbortError');
