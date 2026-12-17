// The Pages build has no Django server unless an API origin was supplied.
export const demoOnly = import.meta.env.PROD &&
  import.meta.env.BASE_URL === '/Bug-Reporting-System/' &&
  !import.meta.env.REACT_APP_API_URL?.trim();
