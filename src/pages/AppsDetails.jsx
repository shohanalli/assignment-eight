
import React from 'react';
import AppDetailsCard from '../component/AppDetailsCard';
import AppDetailsRechars from '../component/AppDetailsRechars';
import { useParams } from 'react-router';
import useApps from '../Hooks/MainHooks';
import AppError from '../component/AppError';
import Loading from '../component/Loading';





const AppsDetails = () => {
const { apps, loading } = useApps();
const{id} = useParams()

const app = apps.find((ap) => ap.id === Number(id));
if (loading){
    return<Loading></Loading>
}
 if (!app) {
    return <AppError></AppError>;
  }
    return (
        <div>
            <AppDetailsCard app = {app}></AppDetailsCard>
            <AppDetailsRechars app = {app}></AppDetailsRechars>
        </div>
    );
};

export default AppsDetails;