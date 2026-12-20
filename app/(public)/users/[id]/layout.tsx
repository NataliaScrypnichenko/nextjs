import type { Metadata } from "next";

export const generateMetadata =
    async ({params}: { params:{id:string} }):Promise<Metadata> => {
    //щоб зайти на конкретного користувача то і тут витягнули Id
    // const newVar = await x;
    // console.log(newVar.params.id);

    const {id} = await params;

    return {
        title:"User page title" + id,
    }
};

// export const metadata: Metadata = {
//     title: "UserLayout metadata",
// };

type Props = {
    children: React.ReactNode;
};

const UserLayout = ({children}: Props) => {
    return (
        <div>
            <hr/>
            user layout:
            {children}
            <hr/>
        </div>
    );
};

export default UserLayout;
