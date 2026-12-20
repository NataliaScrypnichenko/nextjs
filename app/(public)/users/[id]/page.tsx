import {FC} from "react";
import {Metadata} from "next";

type Props = {
    params:{id:string};
};

// export const generateMetadata =
//     async ({params}:Props):Promise<Metadata> => {
//         //щоб зайти на конкретного користувача то і тут витягнули Id
//         // const newVar = await x;
//         // console.log(newVar.params.id);
//
//         const {id} = await params;
//
//         return {
//             title:"User page title" + id,
//         }
//     };

const UserPage: FC<Props> = async ({params}) => {
    const{id} = await params;
    console.log(id);

    // береться з динамічного сигмента урли

    return (
        <div>
            user page {id}
        </div>
    );
};

export default UserPage;
