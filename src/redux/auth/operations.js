import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

//Bu dosya kullanıcıyı içeri alır, token'ı kontrol eder ve geçiş izni verir.

axios.defaults.baseURL = "https://connections-api.goit.global/";

// setAuthHeader: Kullanıcı giriş yaptığında bize verilen "anahtarı" (token) her kapıyı (isteği) açabilmek için axios'un üzerine mühürler.
const setAuthHeader = (token) => {
  axios.defaults.headers.common.Authorization = `Bearer ${token}`;
};

//Kullanıcı çıkış yaptığında yetkisiz erişimi engeller
const clearAuthHeader = () => {
  axios.defaults.headers.common.Authorization = "";
};

// Yeni kullanıcı oluştur -> Register
//credentials -> name, email, password objesidir.
export const register = createAsyncThunk(
  "auth/register",
  async (credentials, thunkAPI) => {
    try {
      //API'a credentials ile birlikte post isteğini gönderiyoruz.
      const response = await axios.post("users/signup", credentials);
      //Başarılıysa token'ı header'a ekliyoruz
      setAuthHeader(response.data.token);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

//Login
export const logIn = createAsyncThunk(
  "auth/login",
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.post("users/login", credentials);
      //Giriş yapıldığında da yine bir token alıyoruz.
      setAuthHeader(response.data.token);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

//Log out
export const logOut = createAsyncThunk("auth/logout", async (_, thunkAPI) => {
  try {
    await axios.post("/users/logout");
    clearAuthHeader();
  } catch (error) {
    return thunkAPI.rejectWithValue(error.message);
  }
});

//Refresh user
export const refreshUser = createAsyncThunk(
  "auth/refresh",
  async (_, thunkAPI) => {
    //Redux state'ine ulaşıp oradaki token'ı alıyoruz.
    const state = thunkAPI.getState();
    const persistedToken = state.auth.token;

    //Eğer tarayıcıda kayıtlı bir token yoksa,
    if (persistedToken === null) {
      return thunkAPI.rejectWithValue("Unable to fetch user");
    }

    try {
      //Sayfa yenilendiği için sıfırlanan tarayıcıdaki token'ı tekrar axios'a tanıtıyoruz.
      setAuthHeader(persistedToken);

      //sunucudan mevcut kullanıcı bilgilerini tekrar istiyoruz.
      const response = await axios.get("/users/current");
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);
