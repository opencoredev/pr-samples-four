// See https://code.example.com/ref
type X = never;
type Y = never;
export const MyMappingPbToGql: {
    [key in X]: never;
} = {};
export const MyOtherMappingPbToGql: {
    [key in Y]: never;
} = {};
