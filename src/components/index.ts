import defaultClientHooks from "./client"
import defaultDocHooks from "./docs"
import defaultServerHooks from "./server"
import { IComponentModule, IStaticPath } from "./types"
import path from "path"
export * from "./types"

export const getDefaultComponentTetplatePath: IStaticPath = (language: string, type?: string) => {
  const d = `/tetplates/${type}/${language}/`;
  return path.join(__dirname, "../../", d);
};

export const defaultClientComponent: IComponentModule= {
  hooks: defaultClientHooks,
  staticPath:  getDefaultComponentTetplatePath,
}

export const defaultDocComponent: IComponentModule= {
  hooks: defaultDocHooks,
  staticPath:  getDefaultComponentTetplatePath,
}

export const defaultServerComponent: IComponentModule= {
  hooks: defaultServerHooks,
  staticPath:  getDefaultComponentTetplatePath,
}