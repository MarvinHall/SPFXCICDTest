import  {ISoftwareListItem } from "./ISoftwareListItem"

export interface ICrudDemoWpState {
    status: string;
    SoftwareListItems: ISoftwareListItem[];
    SoftwareListItem: ISoftwareListItem ;
}