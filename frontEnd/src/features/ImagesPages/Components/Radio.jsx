export default function Radio({id,data,selectDef=false}) {
    return (
        <label htmlFor={id}>
            <input type='radio' id={id} name='NumberOfThread'
                 

             />
            {data}
        </label>
    );
}