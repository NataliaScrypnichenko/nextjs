import {FC} from "react";

type Props = {
    params:{id:string};
};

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
