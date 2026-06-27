// SCSS modullarini TypeScript uchun tiplash (klass nomlari string sifatida).
declare module "*.module.scss" {
  const classes: { readonly [key: string]: string };
  export default classes;
}
