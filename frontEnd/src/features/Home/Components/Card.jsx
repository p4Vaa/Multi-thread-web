import style from '../pages/Home.module.css';
import {ArrowRight} from 'lucide-react';
import {Link} from 'react-router-dom';
export default function Card({Img,pageTit,pageDes,path}){
    return (
        <div className={style.Card} >
           <div className={style.box}>
                {Img }
           </div>

           <div className={style.pageDescription}>
                <h3 className={style.pageTitle}>{pageTit}</h3>
              
                <span>
                    {pageDes}
                </span>
           </div>

           <div className={style.GOTO} >
               <Link to={path} >
                    <ArrowRight color='#6C35DE' />
               </Link> 
           </div>
        </div>
    );
}