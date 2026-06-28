export type Cafe =
{
    name: string;
    priceBracket: number;
    deliveryTimeMinutes: number;
    hours: Hours;
    distance: number;
}

export type Hours =
{
    open: number;
    close: number;
}