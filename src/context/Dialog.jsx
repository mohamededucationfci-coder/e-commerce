// // Hook
// import { useState, createContext, useEffect } from "react";

// // Components
// import AppDialog from "../components/Dialog";
// export const GeneralDialog = createContext({});

// export default function DialogProvider({ children }) {
//   const [dataDialog, setDataDialog] = useState({
//     open: false,
//     severity: "",
//     content: "",
//   });

//   const handleClose = () => setDataDialog((prev) => ({ ...prev, open: false }));

//   useEffect(() => {
//     if (!dataDialog.open) return;

//     const timer = setTimeout(handleClose, 3000);
//     return () => clearTimeout(timer);
//   }, [dataDialog.open, dataDialog.content]);

//   return (
//     <GeneralDialog.Provider value={{ dataDialog, setDataDialog }}>
//       <AppDialog
//         open={dataDialog.open}
//         severity={dataDialog.severity}
//         content={dataDialog.content}
//         handleClose={handleClose}
//       />
//       {children}
//     </GeneralDialog.Provider>
//   );
// }
