import style from './Home.module.css';
import Card from '../Components/Card.jsx';
import IMAGE from '../../../assets/images/THREADDDDD.jpg';
import Image from '../../../assets/images/threadserver-hero.png'
import {  Link   } from "react-router-dom";
import {MoveRight,ImageSparkles,ChartNoAxesCombined} from 'lucide-react'

export default function Home(){
    return (
        <div className={style.HomePage}>
            <div className={style.preview}>

                <div className={style.INTRODUCES}>
                   
                   <div className={style.project}>
                     <span>MULTI-THREADED WEB SERVER</span>
                   </div>
                     
                    <div className={style.GETSTART}>
                        <div className=''>

                            <h1>
                                Process Faster <br />
                                with <span className={style.worker}> Worker Threads </span> 
                            </h1>
                            <p>A Parallel processing platform for image  transformation <br/> and large-scale data analysis.</p>
                    
                            <div  className='btn border-2'> 
                                <Link to='/images-processing' className={style.btn} >Get Started <MoveRight /> </Link>
                            </div>
                        </div>

                        <div className={style.IMAGE}>
                            <img src={IMAGE} />
                        </div>
                    </div>

                    
                </div>
            </div>
            
            <div className={style.cards}>
                <div className={style.PLAFFORMPAGE}>
                  <Card  pageDes='Convert to grayscale , resize  and 
                        process Multiple image in Parallel' 
                        pageTit='Image Processing.'
                        Img={<ImageSparkles size={40}  color='#6C35DE' 
                        />}
                            path='/images-processing'
                     />

                  <Card   pageDes='Analysis Large Datasets to compute 
                          Maximum , Minimum and Average..' 
                                pageTit='Statistical Analysis'
                                Img={<ChartNoAxesCombined size={40} 
                                color='#6C35DE'
                                />}
                                path='/statistics'
                   />
                </div>
            </div>
        </div>
    )
}