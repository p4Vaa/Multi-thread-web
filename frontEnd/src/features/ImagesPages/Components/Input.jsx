import style from '../Pages/ImagePage.module.css';
import {ChevronDown,ChevronUp} from 'lucide-react';

export default function Input({title}){
    return (
         <div className={style.subSizeBox} >
            <span>{title} (px)</span>
            <div className={style.BoxInput}>
                <input type='number' value={800} />
                <div className={style.Linnn}>

                </div>

                <div className={style.BoXRE} >
                    <ChevronUp   size={16} />
                    <ChevronDown size={16} />
                </div>


            </div>

        </div>


    );
}