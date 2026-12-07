import style from './ImagePage.module.css';
import {ImageSparkles  ,Image ,Play} from 'lucide-react';
import UploadBox from '../../../Components/Upload/Upload.jsx'

import Input from '../Components/Input.jsx';
import Radio from '../Components/Radio.jsx';
export default function Images(){

    return (
        <div className={style.Main}>
            <div className={style.PageIntroduce}>
                <div  className={style.box}>
                    <ImageSparkles color='#6C35DE'size={35} />
                </div>
                <div className={style.pageTitle}>
                    <h3>Image Processing</h3>
                    <span>Upload and trasform images by using worker threads.</span>
                </div>
            </div>
        
            <div className={style.card}>
                <div className={style.UPLOAD_DEV} >
                    <div className={style.box2}>
                        <Image size={23} color='#6C35DE ' />
                    </div>
                    <h5>Upload Images</h5>
                </div>

                <UploadBox />

                <h4 className='mt-3 fw-bolder'>
                    Processing Option
                </h4>

                <label className={style.label}>
                    <input type='checkbox' />
                        Convert to grayScale
                </label>
                   <br/>
                <label className={style.label}>
                    <input type='checkbox' />
                        Resize Image
                </label>

                <div className={style.SizeBox} >
                   <Input title={'Width'} />
                   <Input title={'Height'} />
                </div>

                <h5 className={style.HeadThreads}>Select Threads</h5>
                <div className={style.SelectThread}>
                    <Radio id={'one'} selectDef={true} data={'One Thread (Sequential Process)'} />
                    <Radio id={'two'} data={'two Threads'} />
                    <Radio id={'three'}  data={'three Threads'} />
                    <Radio id={'four'}  data={' four Threads'} />

                </div>

                <button className={style.ProcessBtn}><Play color='white' size={18} /> Process Images</button>
            </div>

        </div>
    );
}