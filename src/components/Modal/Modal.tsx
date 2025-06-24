"use client";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useRef, useState } from "react";
import UploadStep from "./UploadStep";
import ReviewStep from "./ReviewStep";
import CustomSnackbar from "../CustomSnackbar";
import { UplodeMasterDataApi } from "@/services/cfco/cfco_service";

type RowData = Record<string, string | number>;
interface ModalProps {
  open: boolean;
  onClose: () => void;
}

const Modal: React.FC<ModalProps> = ({ open, onClose }) => {
  const fileInputRef = useRef<HTMLInputElement>(null!);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileURL, setFileURL] = useState<string>("");
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [sheetData, setSheetData] = useState<RowData[]>([]);
  const [step, setStep] = useState<"upload" | "review">("upload");
  const [currentPage, setCurrentPage] = useState(1);
  const [showSnackbar, setShowSnackbar] = useState(false);
  const entriesPerPage = 5;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.name.endsWith(".xlsx")) {
      alert("Please upload a valid .xlsx file.");
      return;
    }

    setSelectedFile(file);
    setUploadProgress(0);
    setStep("upload");
    // setFileURL(URL.createObjectURL(file));

    // const reader = new FileReader();
    // reader.onload = (event) => {
    //   const data = new Uint8Array(event.target?.result as ArrayBuffer);
    //   const workbook = XLSX.read(data, { type: "array" });
    //   const worksheet = workbook.Sheets[workbook.SheetNames[0]];
    //   const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 }) as (
    //     | string
    //     | number
    //     | null
    //   )[][];
    //   const headers = jsonData[0] as string[];
    //   const rows = jsonData.slice(1);
    //   const structured = rows.map((row) =>
    //     headers.reduce((obj: Record<string, string | number>, key, i) => {
    //       obj[key] = row[i] ?? "";
    //       return obj;
    //     }, {}),
    //   );
    //   setSheetData(structured);
    // };
    // reader.readAsArrayBuffer(file);

    let progress = 0;
    const interval = setInterval(() => {
      progress += 100 / (3000 / 100);
      setUploadProgress(() => {
        const next = Math.min(100, Math.round(progress));
        if (next >= 100) clearInterval(interval);
        return next;
      });
    }, 100);
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setUploadProgress(null);
    setSheetData([]);
    setFileURL("");
    setStep("upload");
    setCurrentPage(1);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleNext = async () => {
    const formData = new FormData();
    formData.append("file", selectedFile as File);
    formData.append("lookup_version", "4af28a55-b142-4348-bc7c-e1ee39578a3e");
    const response = await UplodeMasterDataApi(formData);
    console.log(response);

    if (response.error) {
      return;
    } else {
      console.log(response.response.data);
      setSheetData(response.response.data);
      setStep("review");
    }
  };
  const handleBack = () => setStep("upload");
  const handleUpload = () => {
    setShowSnackbar(true);
    onClose();
    handleRemoveFile();
  };

  const totalPages = Math.ceil(sheetData.length / entriesPerPage);
  const paginatedData = sheetData.slice(
    (currentPage - 1) * entriesPerPage,
    currentPage * entriesPerPage,
  );

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="sm"
        fullWidth
        BackdropProps={{ sx: { backgroundColor: "#D9D9D96B" } }}
      >
        <DialogTitle
          sx={{
            fontWeight: 600,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          Upload New Version
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent>
          {step === "upload" ? (
            <UploadStep
              fileInputRef={fileInputRef}
              selectedFile={selectedFile}
              uploadProgress={uploadProgress}
              fileURL={fileURL}
              onBoxClick={() => fileInputRef.current?.click()}
              onFileChange={handleFileChange}
              onRemoveFile={handleRemoveFile}
            />
          ) : (
            <ReviewStep
              selectedFile={selectedFile}
              fileURL={fileURL}
              sheetData={sheetData}
              paginatedData={paginatedData}
              currentPage={currentPage}
              totalPages={totalPages}
              onPrevPage={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              onNextPage={() =>
                setCurrentPage((p) => Math.min(p + 1, totalPages))
              }
            />
          )}
        </DialogContent>

        <DialogActions
          sx={{ justifyContent: "flex-end", paddingBottom: "30px", mt: 2 }}
        >
          {step === "upload" ? (
            <>
              <Button
                onClick={onClose}
                variant="outlined"
                sx={{
                  textTransform: "none",
                  color: "#00886F",
                  borderColor: "#00886F",
                }}
              >
                Cancel
              </Button>
              <Button
                onClick={handleNext}
                disabled={!selectedFile || uploadProgress !== 100}
                variant="contained"
                sx={{
                  textTransform: "none",
                  backgroundColor:
                    selectedFile && uploadProgress === 100
                      ? "#00886F"
                      : "#D3D3D3",
                  color: "#FFF",
                }}
              >
                Next
              </Button>
            </>
          ) : (
            <>
              <Button
                onClick={handleBack}
                variant="outlined"
                sx={{
                  textTransform: "none",
                  color: "#00886F",
                  borderColor: "#00886F",
                }}
              >
                Back
              </Button>
              <Button
                onClick={handleUpload}
                variant="contained"
                sx={{
                  textTransform: "none",
                  backgroundColor: "#00886F",
                  color: "#FFF",
                }}
              >
                Upload
              </Button>
            </>
          )}
        </DialogActions>
      </Dialog>

      <CustomSnackbar
        open={showSnackbar}
        onClose={() => setShowSnackbar(false)}
        message="New version of file has been uploaded successfully"
      />
    </>
  );
};

export default Modal;
