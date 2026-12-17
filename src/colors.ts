
export enum VanillaColorTag {
    White = 'White',
    Black = 'Black',
    Blue = 'Blue',
    Brown = 'Brown',
    Green = 'Green',
    Grey = 'Grey',
    Orange = 'Orange',
    Pink = 'Pink',
    Purple = 'Purple',
    Red = 'Red',
    Yellow = 'Yellow'
}

export type Color = {
    code: string; // #bada55
    tag: VanillaColorTag; // VanillaColorTag.Yellow
    name: string; // Badass
}

export const Pomegranate: Color = {
    code: '#c53728',
    tag: VanillaColorTag.Red,
    name: 'Pomegranate',
}

export const Shadow: Color = {
    code: '#252b31',
    tag: VanillaColorTag.Black,
    name: 'Shadow'
}

export const Sunflower: Color = {
    code: '#f1c40f',
    tag: VanillaColorTag.Yellow,
    name: 'Sunflower'
}

export const Cream: Color = {
    code: '#e6e5d0',
    tag: VanillaColorTag.White,
    name: 'Cream',
}

export const Evergreen: Color = {
    code: '#05472a',
    tag: VanillaColorTag.Green,
    name: 'Evergreen'
}