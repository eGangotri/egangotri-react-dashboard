import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import { ExecType, invokeFuncBasedOnExecType } from './ExecLauncherUtil';
import ConfirmDialog from '../widgets/ConfirmDialog';
import Spinner from '../widgets/Spinner';
import { Stack, Tooltip } from '@mui/material';
import ExecResponsePanel from './ExecResponsePanel';
import { ExecComponentFormData, ExecComponentProps } from './types';
import InfoIconWithTooltip from 'widgets/InfoIconWithTooltip';
import ExecPopover from './ExecPopover';
import { Dayjs } from 'dayjs';
import { DateRange } from '@mui/x-date-pickers-pro';
import { DateRangePicker } from '@mui/x-date-pickers-pro/DateRangePicker';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';

const ExecComponent: React.FC<ExecComponentProps> = ({
  placeholder = 'Comma Separated Profile Codes',
  buttonText = 'Click me',
  execType = ExecType.LoginToArchive,
  secondTextBoxPlaceHolder = "",
  thirdTextBoxPlaceHolder = "",
  fourthTextBoxPlaceHolder = "",
  secondTextBoxDefaultValue = "",
  thirdTextBoxDefaultValue = "",
  fourthTextBoxDefaultValue = "",
  thirdInputType = "text",
  reactComponent = <></>,
  thirdButton = <></>,
  css = {},
  css2 = {},
  css3 = {},
  css4 = {},
  userInputOneInfo = "",
  userInputTwoInfoNonMandatory: userInputTwoInfo = "",
  userInputThreeInfoNonMandatory: userInputThreeInfo = "",
  userInputFourInfoNonMandatory: userInputFourInfo = "",
  secondComponentRequired = true,
  textBoxOneValue = "",
  textBoxTwoValue = "",
  textBoxThreeValue = "",
  textBoxFourValue = "",
  multiline1stTf = false,
  multiline2ndTf = false,
  multiline3rdTf = false,
  multiline4thTf = false,
  secondAndThirdInSameRow = false,
  rows1stTf = 1,
  rows2ndTf = 1,
  onInputChange,
  onInputChangeSecond,
  onInputChangeFourth,
  onCompleted,
  validationPattern,
  validationMessage,

  validationPattern2,
  validationMessage2,
  confirmDialogMsg = "Do you want to proceed?",
  externalLoading = false,
  onLoadingChange,
  additionalPayload
}) => {
  const [isLoading, setIsLoading] = React.useState<boolean>(false);

  useEffect(() => {
    if (onLoadingChange) {
      onLoadingChange(isLoading);
    }
  }, [isLoading, onLoadingChange]);

  const { register, handleSubmit, setValue, formState: { errors }, reset } = useForm<ExecComponentFormData>({
    mode: 'onChange',
    reValidateMode: 'onChange',
    defaultValues: {
      userInput: textBoxOneValue,
      userInputSecond: textBoxTwoValue || secondTextBoxDefaultValue,
      userInputThird: textBoxThreeValue || thirdTextBoxDefaultValue,
      userInputFourth: textBoxFourValue || fourthTextBoxDefaultValue
    }
  });
  const [openDialog, setOpenDialog] = React.useState<boolean>(false);
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(null);
  const open = Boolean(anchorEl);
  const [formData, setFormData] = React.useState<ExecComponentFormData>({} as ExecComponentFormData);
  const handleClose = () => {
    setAnchorEl(null);
  };
  const [execLogsForPopover, setExecLogsForPopover] = React.useState(<></>);

  const [backendResp, setBackendResp] = React.useState({});
  const [thirdDateRange, setThirdDateRange] = React.useState<DateRange<Dayjs>>([null, null]);

  // const formatResponse = (resp: any): string => {
  //   const date = new Date().toLocaleString();
  //   let result = 'Backend Resp ' + execType + '\n\n';
  //   result += `date: ${date}\n`;

  //   const formatObject = (obj: any, indent: string = ''): string => {
  //     let output = '';
  //     for (const [key, value] of Object.entries(obj)) {
  //       if (Array.isArray(value)) {
  //         output += `${indent}${key}:\n`;
  //         value.forEach((item) => {
  //           if (typeof item === 'object') {
  //             output += formatObject(item, indent + '  ');
  //           } else {
  //             output += `${indent}  ${item}\n`;
  //           }
  //         });
  //       } else if (value && typeof value === 'object') {
  //         output += `${indent}${key}:\n${formatObject(value, indent + '  ')}`;
  //       } else {
  //         output += `${indent}${key}: ${value}\n`;
  //       }
  //     }
  //     return output;
  //   };

  //   return result + formatObject(resp);
  // };

  const funcToInvoke = async (event: React.MouseEvent<HTMLButtonElement | HTMLDivElement>) => {
    try {
      const currentTarget = event.currentTarget
      setOpenDialog(false);
      setIsLoading(true);
      const payloadToPass = additionalPayload ? { ...formData, ...additionalPayload } : formData;
      const _resp = await invokeFuncBasedOnExecType(execType, payloadToPass);
      console.log(`_resp ${JSON.stringify(_resp)}`);
      setIsLoading(false);
      setBackendResp(_resp);
      setExecLogsForPopover(<ExecResponsePanel response={_resp} execType={execType} />);
      setAnchorEl(currentTarget as HTMLButtonElement);
      if (onCompleted) {
        onCompleted(_resp);
      }
    }
    catch (error) {
      console.error(error);
      setIsLoading(false);
    }
  }
  const id = open ? 'simple-popover' : undefined;

  useEffect(() => {
    if (textBoxOneValue) setValue('userInput', textBoxOneValue);
  }, [textBoxOneValue, setValue]);

  useEffect(() => {
    if (textBoxTwoValue) setValue('userInputSecond', textBoxTwoValue);
  }, [textBoxTwoValue, setValue]);

  useEffect(() => {
    if (textBoxThreeValue) setValue('userInputThird', textBoxThreeValue);
  }, [textBoxThreeValue, setValue]);

  useEffect(() => {
    if (textBoxFourValue) setValue('userInputFourth', textBoxFourValue);
  }, [textBoxFourValue, setValue]);

  const onSubmit = async (data: ExecComponentFormData) => {
    setOpenDialog(true);
    setFormData(data)
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (onInputChange) {
      onInputChange(event.target.value);
    }
  };

  const handleInputChangeSecond = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (onInputChangeSecond) {
      onInputChangeSecond(event.target.value);
    }
  };

  const handleInputChangeFourth = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (onInputChangeFourth) {
      onInputChangeFourth(event.target.value);
    }
  };

  const handleThirdDateRangeChange = (newValue: DateRange<Dayjs>) => {
    setThirdDateRange(newValue);
    const [startDate, endDate] = newValue;
    const formattedValue = startDate && endDate ? `${startDate.format('YYYY/MM/DD')}-${endDate.format('YYYY/MM/DD')}` : "";
    setValue('userInputThird', formattedValue);
  };

  return (
    <Stack spacing={2} sx={{ width: '100%' }}>
      <Box display="flex" alignItems="center" gap={4} mb={2}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Stack direction={"row"}>
            <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-end' }}>
              <TextField variant="outlined"
                placeholder={placeholder}
                {...register('userInput', {
                  required: "This field is required",
                  validate: (value) => {
                    if (validationPattern && !validationPattern.test(value)) {
                      return validationMessage || "Invalid input";
                    }
                    return true;
                  },
                  onChange: handleInputChange
                })}
                error={Boolean(errors.userInput)}
                sx={{
                  marginRight: "30px",
                  marginBottom: "20px",
                  ...css,
                  ...(errors.userInput ? { backgroundColor: '#ffcdd2' } : {})
                }}
                helperText={errors.userInput?.message}
                rows={rows1stTf}
                multiline={multiline1stTf}
              />
              {userInputOneInfo && <InfoIconWithTooltip input={userInputOneInfo} />
              }
            </Box>
            {isLoading && <Spinner />}
          </Stack>
          <ExecPopover id={id} open={open} anchorEl={anchorEl} onClose={handleClose}>
            {execLogsForPopover}
          </ExecPopover>

          <Box sx={{
            display: 'flex',
            flexDirection: secondAndThirdInSameRow ? 'row' : 'column',
            alignItems: secondAndThirdInSameRow ? 'flex-start' : 'stretch',
            gap: secondAndThirdInSameRow ? 2 : 0
          }}>
          {secondTextBoxPlaceHolder?.length > 0 ?
            <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start' }}>
              <TextField variant="outlined"
                placeholder={secondTextBoxPlaceHolder}
                {...register('userInputSecond', secondComponentRequired === true ? {
                  required: "This field is required",
                  validate: (value) => {
                    if (validationPattern2 && !validationPattern2.test(value||"")) {
                      return validationMessage2 || "Invalid input";
                    }
                    return true;
                  },
                  onChange: handleInputChangeSecond
                } : {
                  onChange: handleInputChangeSecond
                })}
                error={Boolean(errors.userInputSecond)}
                sx={{ marginRight: secondAndThirdInSameRow ? 0 : "30px", width: "250px", ...css2 }}
                helperText={errors.userInputSecond?.message}
                rows={rows2ndTf}
                multiline={multiline2ndTf}
                fullWidth
              />

              {userInputTwoInfo && <InfoIconWithTooltip input={userInputTwoInfo} />}
            </Box>
            : null
          }

          {thirdTextBoxPlaceHolder?.length > 0 ?
            <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start' }}>

              {thirdInputType === "dateRange" ?
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <>
                    <input type="hidden" {...register('userInputThird')} />
                    <DateRangePicker
                      value={thirdDateRange}
                      onChange={handleThirdDateRangeChange}
                      format="YYYY/MM/DD"
                      slotProps={{
                        textField: {
                          placeholder: thirdTextBoxPlaceHolder,
                          sx: secondAndThirdInSameRow
                            ? { width: "250px", ...css3 }
                            : { paddingTop: "30px", marginTop: "30px", width: "250px", ...css3 },
                          error: Boolean(errors.userInputThird),
                          helperText: errors.userInputThird?.message,
                        },
                      }}
                    />
                  </>
                </LocalizationProvider>
                :
                <TextField variant="outlined"
                  placeholder={thirdTextBoxPlaceHolder}
                  {...register('userInputThird')}
                  error={Boolean(errors.userInputThird)}
                  sx={{ marginTop: secondAndThirdInSameRow ? 0 : "30px", width: "250px", ...css3 }}
                  multiline={multiline3rdTf}
                  helperText={errors.userInputThird?.message} />
              }
              {userInputThreeInfo && <InfoIconWithTooltip input={userInputThreeInfo} />}
            </Box>
            : null
          }

          {fourthTextBoxPlaceHolder?.length > 0 ?
            <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start' }}>
              <TextField variant="outlined"
                placeholder={fourthTextBoxPlaceHolder}
                {...register('userInputFourth', {
                  onChange: handleInputChangeFourth
                })}
                error={Boolean(errors.userInputFourth)}
                sx={{ marginTop: secondAndThirdInSameRow ? 0 : "30px", width: "250px", ...css4 }}
                multiline={multiline4thTf}
                helperText={errors.userInputFourth?.message} />
              {userInputFourInfo && <InfoIconWithTooltip input={userInputFourInfo} />}
            </Box>
            : null
          }
          </Box>

          {reactComponent}
          <Box sx={{ marginTop: "10px" }}>
            <Button variant="contained" color="primary" type="submit" disabled={isLoading || externalLoading} sx={{ marginRight: "10px", marginBottom: "10px" }}>
              {buttonText}
            </Button>
            <Button variant="contained" color="primary" type="reset" disabled={isLoading || externalLoading} onClick={() => reset()} sx={{ marginRight: "10px", marginBottom: "10px" }}>
              Reset
            </Button>
            {thirdButton}
          </Box>
        </form>
        <ConfirmDialog openDialog={openDialog}
          handleClose={handleClose}
          setOpenDialog={setOpenDialog}
          invokeFuncOnClick={funcToInvoke}
          confirmDialogMsg={confirmDialogMsg} />
      </Box>
    </Stack>
  );
};

export default ExecComponent;
