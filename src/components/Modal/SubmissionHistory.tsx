"use client";

import React from "react";
import styles from "@/styles/submissionHistoryPopup.module.scss";
import { SubmissionHistoryProps } from "@/interfaces/submissionhistory";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import Icon from "../IconConfig";
import { formatDateMMDDYYYY } from "@/utils/formatters";

const SubmissionHistoryPopup: React.FC<SubmissionHistoryProps> = ({
  open,
  onClose,
  submissionsHistory,
}) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{ className: styles.popupWrapper }}
    >
      <DialogTitle className={styles.dialogTitle}>
        <div className={styles.titleRow}>
          <Typography variant="h6" className={styles.titleText}>
            Submission History
          </Typography>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </div>
        <Typography variant="body2" className={styles.subTitle}>
          This log shows who submitted updates to this order and when.
        </Typography>
      </DialogTitle>

      <DialogContent className={styles.dialogContent} sx={{ height: "320px" }}>
        <div className={styles.listWrapper}>
          {submissionsHistory?.map((entry, index) => (
            <div key={index} className={styles.entry}>
              <div className={styles.flex}>
                <span className={styles.statusDot} />

                <div className={styles.meta}>
                  <Typography
                    variant="body1"
                    className={styles.name}
                    sx={{ fontSize: "0.938rem" }}
                  >
                    Submitted by {entry?.userDetails?.name}
                  </Typography>
                  <Typography variant="body2" className={styles.version}>
                    Submission version : {entry.submissionVersion}
                  </Typography>
                </div>
              </div>

              <div className={styles.timeInfo}>
                <span className={styles.timeItem}>
                  <Icon name="calendar" size={15} />{" "}
                  {formatDateMMDDYYYY(entry.createdAt)}
                </span>

                <span className={styles.divider} />

                <span className={styles.timeItem}>
                  <Icon name="clock" size={15} />{" "}
                  {new Date(entry.createdAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SubmissionHistoryPopup;
