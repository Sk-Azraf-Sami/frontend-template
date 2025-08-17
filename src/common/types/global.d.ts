export type RecordID = string | number;
export type ChildrenProps = { children: ReactNode };

export type UpperSnakecase<S extends string> =
  S extends `${infer T}${infer U}${infer V}`
    ? T extends Lowercase<T>
      ? `${Uppercase<T>}${U extends Uppercase<U>
          ? "_"
          : ""}${UpperSnakecase<`${U}${V}`>}`
      : `${Uppercase<T>}${UpperSnakecase<`${U}${V}`>}`
    : Uppercase<S>;
