import axios from 'axios';

const isApiErrorData = (value) => {
  return (
    typeof value === 'object' && value !== null && 'code' in value && typeof value.code === 'string'
  );
};

export const extractApiErrorCode = (error) => {
  if (!axios.isAxiosError(error)) {
    return undefined;
  }

  const responseData = error.response?.data;
  if (!responseData || typeof responseData !== 'object') {
    return undefined;
  }

  if (isApiErrorData(responseData.error) && responseData.error.code) {
    return responseData.error.code;
  }

  if (isApiErrorData(responseData) && responseData.code) {
    return responseData.code;
  }

  return undefined;
};
