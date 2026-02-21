import AppLayoutTemplate from '@/layouts/app/app-sidebar-layout';
import type { AppLayoutProps } from '@/types';
import { toast, Toaster } from 'sonner';
import { useEffect } from 'react';
import { usePage } from '@inertiajs/react'


export default ({ children, breadcrumbs, ...props }: AppLayoutProps) => {

const {flash}: any = usePage().props;
    useEffect(() => {
        if (flash && flash.success){
            toast.success(flash.success);
        }
        if (flash && flash.error){
            toast.error(flash.error);
        }
         if (flash && flash.warning){
            toast.warning(flash.warning);
        }
         if (flash && flash.info){
            toast.info(flash.info);
        }
    }, [flash])

    return (
    <AppLayoutTemplate breadcrumbs={breadcrumbs} {...props}>
         <Toaster
                position='top-right'
                duration={3000}
                richColors/>
        {children}
    </AppLayoutTemplate>
    )
};
