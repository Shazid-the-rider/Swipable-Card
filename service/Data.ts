import img1 from '../assets/img1.png'
import img2 from '../assets/img2.png'
import img3 from '../assets/img3.png'
import img4 from '../assets/img4.png'
import img5 from '../assets/img5.png'
import { ImageSourcePropType } from 'react-native'
export type Pattern ={
    id:number,
    img:ImageSourcePropType
}
export const data:Pattern[] = [
    {
        id: 1,
        img:img1
    },
    {
        id: 2,
        img:img2
    },
    {
        id: 3,
        img:img3
    },
    {
        id: 4,
        img:img4
    },
    {
        id: 5,
        img:img5
    },
]