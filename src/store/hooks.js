// src/store/hooks.js
import { useDispatch, useSelector } from "react-redux";

// 封装 useDispatch
export const useAppDispatch = () => useDispatch();

// 封装 useSelector
export const useAppSelector = useSelector;
