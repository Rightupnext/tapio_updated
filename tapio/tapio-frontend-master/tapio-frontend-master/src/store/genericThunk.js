import { createAsyncThunk } from "@reduxjs/toolkit";
import { notification } from "antd";
import api from "./api";
import { setRedirect } from "../store/slices/navigationSlice";

// Generic thunk creator
export const createApiThunk = (
  name,
  { method, url, onSuccessDispatch, isMultipart = false, requireAuth = false }, // add isMultipart flag
) =>
  createAsyncThunk(
    name,
    async (payload = {}, { rejectWithValue, dispatch }) => {
      try {
        let response;
        const lower = method.toLowerCase();

        let finalUrl = url;

        const paramMatches = finalUrl.match(/:([a-zA-Z0-9_]+)/g);
        if (paramMatches) {
          paramMatches.forEach((match) => {
            const paramName = match.slice(1); // remove ":"
            if (payload[paramName]) {
              finalUrl = finalUrl.replace(match, payload[paramName]);
            } else if (payload.id && paramName === "id") {
              // Fallback for strict :id pattern
              finalUrl = finalUrl.replace(match, payload.id);
            }
          });
        }

        // ---------------- GET ----------------
        // if (lower === "get") {
        //   response = await api.get(finalUrl);
        // }
        if (lower === "get") {
          response = await api.get(finalUrl, {
            params: payload.params, // ✅ THIS IS REQUIRED
          });
        }
        // ---------------- MULTIPART ----------------
        else if (isMultipart) {
          response = await api[lower](finalUrl, payload.data, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
        }

        // ---------------- JSON ----------------
        else {
          response = await api[lower](finalUrl, payload);
        }

        // Success notification
        if (response.data?.message) {
          notification.success({ title: response.data.message });
        }

        // Auto dispatch extra thunk if provided
        if (onSuccessDispatch) {
          dispatch(onSuccessDispatch());
        }

        return response.data;
      } catch (err) {
        const status = err.response?.status; // ✅ FIX
        const backendMsg =
          err.response?.data?.error ||
          err.response?.data?.message ||
          err.message ||
          "Something went wrong";

        // ✅ 401 HANDLING
        if (status === 401) {
          if (requireAuth) {
            dispatch(setRedirect("/login")); // 🔁 redirect only if needed
          }
          // ❗ No notification for 401
        } else {
          notification.error({ title: backendMsg });
        }

        return rejectWithValue({
          message: backendMsg,
          status: err.response?.status || 500,
          data: err.response?.data || null,
        });
      }
    },
  );
