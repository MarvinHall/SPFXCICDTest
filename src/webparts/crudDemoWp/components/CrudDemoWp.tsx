import * as React from "react";
import styles from "./CrudDemoWp.module.scss";
import type { ICrudDemoWpProps } from "./ICrudDemoWpProps";
import { ICrudDemoWpState } from "./ICrudDemoWpState";
/* import {
  ISPHttpClientOptions,
  SPHttpClient,
  SPHttpClientConfiguration,
  SPHttpClientResponse
} from '@microsoft/sp-http';
 */
import { DetailsList } from "@fluentui/react/lib/DetailsList";

import {
  //PrimaryButton,
  TextField,
  Stack,
  DetailsListLayoutMode,
  CheckboxVisibility,
  SelectionMode,
  Dropdown,
  //IDropdown,
  //IDropdownOption,
  ITextFieldStyles,
  IDropdownStyles,
  //DetailsRowCheck,
  Selection,
} from "@fluentui/react";

// set detailsList Columns
let _softwareColumns = [
  {
    key: "ID",
    name: "ID",
    fieldName: "ID",
    minWidth: 50,
    maxWidth: 100,
    isResizeable: true,
  },
  {
    key: "Title",
    name: "Title",
    fieldName: "Title",
    minWidth: 50,
    maxWidth: 100,
    isResizeable: true,
  },
  {
    key: "SoftwareName",
    name: "SoftwareName",
    fieldName: "SoftwareName",
    minWidth: 50,
    maxWidth: 100,
    isResizeable: true,
  },
  {
    key: "SoftwareVendor",
    name: "SoftwareVendor",
    fieldName: "SoftwareVendor",
    minWidth: 50,
    maxWidth: 100,
    isResizeable: true,
  },
  {
    key: "SoftwareVersion",
    name: "SoftwareVersion",
    fieldName: "SoftwareVersion",
    minWidth: 50,
    maxWidth: 100,
    isResizeable: true,
  },
  {
    key: "SoftwareDescription",
    name: "SoftwareDescription",
    fieldName: "SoftwareDescription",
    minWidth: 50,
    maxWidth: 150,
    isResizeable: true,
  },
];

const textFieldStyles: Partial<ITextFieldStyles> = {
  fieldGroup: { width: 300 },
};
//const narrowTextFieldStyles: Partial<ITextFieldStyles> = { fieldGroup: {width: 300}};
const narrowDropdownStyles: Partial<IDropdownStyles> = {
  dropdown: { width: 300 },
};

export default class CrudDemoWp extends React.Component<
  ICrudDemoWpProps,
  ICrudDemoWpState
> {
  private _selection: Selection;

  constructor(props: ICrudDemoWpProps, state: ICrudDemoWpState) {
    super(props);

    this._selection = new Selection({
      onSelectionChanged: this.OnItemsSelectedChange,
    });

    this.state = {
      status: "Ready",
      SoftwareListItems: [],
      SoftwareListItem: {
        Id: 0,
        Title: "",
        SoftwareName: "",
        SoftwareVersion: "",
        SoftwareVendor: "Select an Option",
        SoftwareDescription: "",
      },
    };
  }

  private OnItemsSelectedChange = () => {
    const selectedItems = this._selection.getSelection();
    if (selectedItems && selectedItems.length > 0) {
      this.setState({
        SoftwareListItem: selectedItems[0] as any,
      });
    }
  };

  public render(): React.ReactElement<ICrudDemoWpProps> {
    //const dropdownref = React.createRef<IDropdown>();

    return (
      <div className={styles.welcome}>
        <Stack tokens={{ childrenGap: 10 }}>
          <TextField
            label="ID"
            required={true}
            value={this.state.SoftwareListItem.Id.toString()}
            onChange={(event, newValue) => {
              const parsedId = parseInt(newValue || "0", 10);
              this.setState((prevState) => ({
                SoftwareListItem: {
                  ...prevState.SoftwareListItem,
                  Id: isNaN(parsedId) ? 0 : parsedId,
                },
              }));
            }}
            styles={textFieldStyles}
          />

          <TextField
            label="Title"
            required={true}
            value={this.state.SoftwareListItem.Title}
            onChange={(event, newValue) => {
              this.setState((prevState) => ({
                SoftwareListItem: {
                  ...prevState.SoftwareListItem,
                  Title: newValue || "",
                },
              }));
            }}
            styles={textFieldStyles}
          />

          <TextField
            label="Software Name"
            required={true}
            value={this.state.SoftwareListItem.SoftwareName}
            onChange={(event, newValue) => {
              this.setState((prevState) => ({
                SoftwareListItem: {
                  ...prevState.SoftwareListItem,
                  SoftwareName: newValue || "",
                },
              }));
            }}
            styles={textFieldStyles}
          />

          <TextField
            label="Software Description"
            required={true}
            value={this.state.SoftwareListItem.SoftwareDescription}
            onChange={(event, newValue) => {
              this.setState((prevState) => ({
                SoftwareListItem: {
                  ...prevState.SoftwareListItem,
                  SoftwareDescription: newValue || "",
                },
              }));
            }}
            styles={textFieldStyles}
          />

          <TextField
            label="Software Version"
            required={true}
            value={this.state.SoftwareListItem.SoftwareVersion}
            onChange={(event, newValue) => {
              this.setState((prevState) => ({
                SoftwareListItem: {
                  ...prevState.SoftwareListItem,
                  SoftwareVersion: newValue || "",
                },
              }));
            }}
            styles={textFieldStyles}
          />

          <Dropdown
            placeholder="Select an Option"
            label="Software Vendor"
            options={[
              { key: "Sun", text: "Sun" },
              { key: "Microsoft", text: "Microsoft" },
              { key: "Google", text: "Google" },
              { key: "Oracle", text: "Oracle" },
            ]}
            selectedKey={this.state.SoftwareListItem.SoftwareVendor}
            styles={narrowDropdownStyles}
            required
            onChange={(event, option) => {
              this.setState((prevState) => ({
                SoftwareListItem: {
                  ...prevState.SoftwareListItem,
                  SoftwareVendor: option?.key.toString() || "",
                },
              }));
            }}
          />

          <Stack tokens={{ childrenGap: 10 }}>
            {/* <PrimaryButton 
          text="Add"
          title='Add'
          onClick={this._bntAdd_click}          
          />
          <PrimaryButton 
          text="Update"
          title='Update'
          onClick={this._btnUpdate_click}          />
          <PrimaryButton 
          text="Delete"
          title='Delete'
          onClick={this._btnDelete_click}          
          /> 
                  

 */}
          </Stack>

          <div id="divStatus">{this.state.status}</div>

          <DetailsList
            items={this.state.SoftwareListItems}
            columns={_softwareColumns}
            setKey="Id"
            selectionMode={SelectionMode.single}
            checkboxVisibility={CheckboxVisibility.onHover}
            layoutMode={DetailsListLayoutMode.fixedColumns}
            compact={true}
            selection={this._selection}
          />
        </Stack>
      </div>
    );
  }
}
