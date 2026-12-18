import React from "react";

export default function Jelly() {
  return (
    <svg className="jelly" viewBox="0 0 260 160" aria-hidden="true">
      <g fill="currentColor">
        <path d="M39 42Q41 57 53 59Q41 61 39 76Q37 61 25 59Q37 57 39 42M212 86Q214 97 223 99Q214 101 212 112Q210 101 201 99Q210 97 212 86" />
        <circle cx="58" cy="109" r="3" />
      </g>
      <path
        d="M202 41l9-12m-1 21 16-5"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <ellipse
        cx="130"
        cy="148"
        rx="49"
        ry="5"
        fill="currentColor"
        opacity=".13"
      />
      <g className="bounce">
        <g transform="rotate(-12 130 80)" stroke="#20211c" strokeWidth="3">
          <path
            className="petals"
            fill="#c0fa46"
            d="M91 46C78 6 136-7 145 31C171-3 215 34 180 62C223 66 209 122 172 108C188 148 131 161 122 122C97 157 51 121 83 94C41 95 47 37 91 46Z"
          />
          <path
            d="M101 28q5-9 15-9"
            stroke="white"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />
          <g className="eyes" fill="#20211c">
            <ellipse cx="118" cy="65" rx="4" ry="10" />
            <ellipse cx="144" cy="65" rx="4" ry="10" />
          </g>
          <path
            d="M110 85c6 20 35 20 42 0"
            fill="none"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      </g>
    </svg>
  );
}
