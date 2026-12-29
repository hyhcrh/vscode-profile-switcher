import * as vscode from "vscode";
export class WorkbenchState {
  isWorkspaceFile = false;
  currentFolder = "";
  isOpenTextDocument = false;
  isNothing = false;
  constructor() {
    const workspace = vscode.workspace;
    const workspaceFile = workspace.workspaceFile;
    const workspaceFolders = workspace.workspaceFolders;
    const length = workspace.textDocuments.length;

    this.isWorkspaceFile = !!workspaceFile;

    this.currentFolder = workspaceFolders ? workspaceFolders[0].uri.fsPath : "";

    this.isOpenTextDocument = length !== 0;
    if (
      !this.isWorkspaceFile &&
      this.currentFolder === "" &&
      !this.isOpenTextDocument
    ) {
      this.isNothing = true;
    } else {
      this.isNothing = false;
    }
  }
}
