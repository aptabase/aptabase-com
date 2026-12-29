import type { SvgComponent } from "astro/types";
import type { Sdk } from "./sdks";
import Apple from "../assets/icons/apple.svg";
import Android from "../assets/icons/android.svg";
import Flutter from "../assets/icons/flutter.svg";
import ReactNative from "../assets/icons/react-native.svg";
import Nativescript from "../assets/icons/nativescript.svg";
import Electron from "../assets/icons/electron.svg";
import Tauri from "../assets/icons/tauri.svg";
import Dotnet from "../assets/icons/dotnet.svg";
import Javascript from "../assets/icons/javascript.svg";
import Nextjs from "../assets/icons/nextjs.svg";
import Angular from "../assets/icons/angular.svg";
import Chrome from "../assets/icons/chrome.svg";
import Unity from "../assets/icons/unity.svg";
import Unreal from "../assets/icons/unreal.svg";
import Godot from "../assets/icons/godot.svg";
import Python from "../assets/icons/python.svg";
import Cpp from "../assets/icons/cpp.svg";

/**
 * Logo of each SDK, by SDK id. Kept apart from sdks.ts, which has no imports.
 *
 * These end up as inline <svg> in one document, so any id inside a file must
 * be unique across all icons: prefix it with the file name ("chrome-a").
 *
 * Do not remove the copies in public/tools: the Aptabase dashboard loads them
 * from https://aptabase.com/tools/*.svg (frameworks.ts in aptabase/aptabase).
 */
const icons: Record<string, SvgComponent> = {
  swift: Apple,
  kotlin: Android,
  flutter: Flutter,
  "react-native": ReactNative,
  nativescript: Nativescript,
  electron: Electron,
  tauri: Tauri,
  maui: Dotnet,
  web: Javascript,
  react: Nextjs,
  angular: Angular,
  browser: Chrome,
  unity: Unity,
  unreal: Unreal,
  godot: Godot,
  python: Python,
  cpp: Cpp,
};

export function sdkIcon(sdk: Sdk): SvgComponent {
  const icon = icons[sdk.id];
  if (!icon) throw new Error(`No icon for SDK "${sdk.id}" in sdkIcons.ts`);
  return icon;
}
