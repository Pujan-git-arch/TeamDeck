import {Outlet} from 'react-router-dom';
import { DashboardLayout as  ToolpadLayout, PageContainer } from '@toolpad/core';



export default function DashboardLayout() {

    return (
        <ToolpadLayout>
            <PageContainer>
                <Outlet />
            </PageContainer>
        </ToolpadLayout>
    )

}