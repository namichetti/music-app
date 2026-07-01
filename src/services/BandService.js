import axios from 'axios';

const BAND_API_BASE_URL = "http://localhost:8080/api/v1/bands";

export const listBands = () => axios.get(BAND_API_BASE_URL);

export const createBand = (band) => axios.post(BAND_API_BASE_URL, band);

export const getBandById = (id) => axios.get(BAND_API_BASE_URL + '/' + id);

export const updateBand = (id, band) => axios.put(BAND_API_BASE_URL + '/' + id, band);

export const deleteBand = (id) => axios.delete(BAND_API_BASE_URL + '/' + id);
