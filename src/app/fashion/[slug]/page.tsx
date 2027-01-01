import Story, {generateMetadata as metadataFor} from "../../[category]/[slug]/page";
type Props={params:Promise<{slug:string}>};
function fashion({params}:Props){
  return {params:params.then(({slug})=>({slug,category:"fashion"}))};
}
export function generateMetadata(props:Props){return metadataFor(fashion(props))}
export default function FashionStory(props:Props){return Story(fashion(props))}
