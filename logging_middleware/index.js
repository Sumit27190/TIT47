const axios = require("axios");

const Log = async (stack, level, pkg, message) => {

  try {

    await axios.post(
      "http://4.224.186.213/evaluation-service/logs",
      {
        stack,
        level,
        package: pkg,
        message
      },
      {
        headers: {
          Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyMzUxMDIwNy5kaXRAZHlwdnAuZWR1LmluIiwiZXhwIjoxNzc5MTAyNDA0LCJpYXQiOjE3NzkxMDE1MDQsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiIxOGEyZDUxYy1hNjdmLTQ5NDktYjNhYS03NTUwNTQ1OWIzMWMiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJzdW1pdCBrYXBzZSIsInN1YiI6ImQ1MTY5MDg4LTdlYWMtNGFlNi1hYWY4LTAxMGQ2MTFkM2FjNyJ9LCJlbWFpbCI6IjIzNTEwMjA3LmRpdEBkeXB2cC5lZHUuaW4iLCJuYW1lIjoic3VtaXQga2Fwc2UiLCJyb2xsTm8iOiJ0aXQ0NyIsImFjY2Vzc0NvZGUiOiJmekVRU1EiLCJjbGllbnRJRCI6ImQ1MTY5MDg4LTdlYWMtNGFlNi1hYWY4LTAxMGQ2MTFkM2FjNyIsImNsaWVudFNlY3JldCI6InlBUFdXWFJhWEVudk1YSmUifQ.d7ZEf2_hzCcm2T2FHmudVHsQ56HL9jZleyEBdD57ihQ",
          "Content-Type": "application/json"
        }
      }
    );

    console.log("Log Success");

  } catch (error) {

    console.log("Logger Failed");

  }
};

module.exports = Log;